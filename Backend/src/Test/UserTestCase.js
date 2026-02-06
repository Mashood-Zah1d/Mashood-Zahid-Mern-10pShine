import { expect } from 'chai';
import sinon from 'sinon';
import { 
  Signup, Login, Logout, ChangePassword,
  ForgotPassword, VerifyResetCode, ResetPassword, getCurrentUser
} from '../Controller/User.Controller.js';
import ApiResponse from '../Utils/ApiResponse.js';

describe('User Controllers', function () {
  
  // ------------------- SIGNUP -------------------
  describe('Signup Controller', function () {
    let req, res, mockUserModel, cloudinaryStub;

    beforeEach(() => {
      req = {
        body: { username: 'john', fullname: 'John Doe', email: 'john@example.com', password: '123456' },
        files: { profilepic: [{ path: '/tmp/profile.jpg' }] }
      };
      res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
      mockUserModel = { findOne: sinon.stub(), create: sinon.stub(), findById: sinon.stub() };
      cloudinaryStub = sinon.stub().resolves('http://cloudinary.com/fakepic.jpg');
    });

    it('should create a user successfully', async function () {
      mockUserModel.findOne.onFirstCall().resolves(null);
      mockUserModel.create.resolves({ _id: '123' });
      mockUserModel.findById.returns({ select: sinon.stub().resolves({ _id: '123', username: 'john', email: 'john@example.com' }) });

      await Signup(mockUserModel, cloudinaryStub)(req, res);

      const response = res.json.firstCall.args[0];
      expect(response.statusCode).to.equal(200);
      expect(response.success).to.be.true;
      expect(response.message).to.equal('User Created Successfully');
      expect(response.data.username).to.equal('john');
    });
  });

  // ------------------- LOGIN -------------------
  describe('Login Controller', function () {
    let req, res, mockUser, mockUserModel, mockGenerateToken;

    beforeEach(() => {
      req = { body: { email: 'john@example.com', password: '123456' } };
      res = { status: sinon.stub().returnsThis(), cookie: sinon.stub().returnsThis(), json: sinon.stub() };

      mockUser = {
        _id: '123',
        isPasswordCorrect: sinon.stub().resolves(true)
      };

      mockUserModel = {
        findOne: sinon.stub().resolves(mockUser),
        findById: sinon.stub().returns({ select: sinon.stub().resolves({ _id: '123', username: 'john', email: 'john@example.com' }) })
      };

      mockGenerateToken = sinon.stub().resolves({ accessToken: 'access123', refreshToken: 'refresh123' });
    });

    it('should login successfully', async function () {
      await Login(mockUserModel, mockGenerateToken)(req, res);

      expect(res.cookie.calledWith('accessToken', 'access123')).to.be.true;
      expect(res.cookie.calledWith('refreshToken', 'refresh123')).to.be.true;

      const response = res.json.firstCall.args[0];
      expect(response.statusCode).to.equal(200);
      expect(response.message).to.equal('User Logged In Successfully!');
    });
  });

  // ------------------- LOGOUT -------------------
  describe('Logout Controller', function () {
    let req, res, mockUserModel;

    beforeEach(() => {
      req = { user: { _id: '123' } };
      res = { status: sinon.stub().returnsThis(), clearCookie: sinon.stub().returnsThis(), json: sinon.stub() };
      mockUserModel = { findByIdAndUpdate: sinon.stub().resolves({}) };
    });

    it('should logout successfully', async function () {
      await Logout(mockUserModel)(req, res);

      expect(res.clearCookie.calledWith('accessToken')).to.be.true;
      expect(res.clearCookie.calledWith('refreshToken')).to.be.true;

      const response = res.json.firstCall.args[0];
      expect(response.statusCode).to.equal(200);
      expect(response.message).to.equal('User Logged Out');
    });
  });

  // ------------------- CHANGE PASSWORD -------------------
  describe('ChangePassword Controller', function () {
    let req, res, mockUserModel, mockUser;

    beforeEach(() => {
      req = { user: { _id: '123' }, body: { oldPassword: 'oldPass', newPassword: 'newPass' } };
      res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
      mockUser = { _id: '123', isPasswordCorrect: sinon.stub(), save: sinon.stub().resolves() };
      mockUserModel = { findById: sinon.stub().resolves(mockUser) };
    });

    it('should change password successfully', async function () {
      mockUser.isPasswordCorrect.resolves(true);
      await ChangePassword(mockUserModel)(req, res);
      expect(mockUser.password).to.equal('newPass');
      expect(res.json.firstCall.args[0].message).to.equal('Password Has Been Changed');
    });

    it('should throw error for wrong old password', async function () {
      mockUser.isPasswordCorrect.resolves(false);
      try {
        await ChangePassword(mockUserModel)(req, res);
        throw new Error('Should not reach');
      } catch (err) {
        expect(err.message).to.equal('Incorrect Password');
      }
    });
  });

  // ------------------- FORGOT PASSWORD -------------------
  describe('ForgotPassword Controller', function () {
    let req, res, mockUserModel, mockUser, sendEmailStub;

    beforeEach(() => {
      req = { body: { email: 'john@example.com' } };
      res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
      mockUser = { email: 'john@example.com', save: sinon.stub().resolves() };
      mockUserModel = { findOne: sinon.stub().resolves(mockUser) };
      sendEmailStub = sinon.stub().resolves(true);
    });

    it('should send reset code email', async function () {
      await ForgotPassword(mockUserModel, sendEmailStub)(req, res);

      expect(mockUser.resetCode).to.be.a('number');
      expect(mockUser.resetCodeExpires).to.be.a('number');
      expect(sendEmailStub.calledOnceWith('john@example.com', mockUser.resetCode)).to.be.true;

      const response = res.json.firstCall.args[0];
      expect(response.message).to.equal('Reset Code Sent To Email');
    });
  });

  // ------------------- VERIFY RESET CODE -------------------
  describe('VerifyResetCode Controller', function () {
    let req, res, mockUserModel, mockUser;

    beforeEach(() => {
      req = { body: { email: 'john@example.com', code: 123456 } };
      res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
      mockUser = { email: 'john@example.com', resetCode: 123456, resetCodeExpires: Date.now() + 10000 };
      mockUserModel = { findOne: sinon.stub().resolves(mockUser) };
    });

    it('should verify code successfully', async function () {
      await VerifyResetCode(mockUserModel)(req, res);
      expect(res.json.firstCall.args[0].message).to.equal('Code Verified');
    });

    it('should throw for invalid code', async function () {
      mockUser.resetCode = 999999;
      try { await VerifyResetCode(mockUserModel)(req, res); } catch (err) {
        expect(err.message).to.equal('Invalid Reset Code');
      }
    });

    it('should throw for expired code', async function () {
      mockUser.resetCodeExpires = Date.now() - 1000;
      try { await VerifyResetCode(mockUserModel)(req, res); } catch (err) {
        expect(err.message).to.equal('Code Expired');
      }
    });
  });

  // ------------------- RESET PASSWORD -------------------
  describe('ResetPassword Controller', function () {
    let req, res, mockUserModel, mockUser;

    beforeEach(() => {
      req = { body: { email: 'john@example.com', code: 123456, newPassword: 'newPass' } };
      res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
      mockUser = { email: 'john@example.com', resetCode: 123456, resetCodeExpires: Date.now() + 10000, save: sinon.stub().resolves() };
      mockUserModel = { findOne: sinon.stub().resolves(mockUser) };
    });

    it('should reset password successfully', async function () {
      await ResetPassword(mockUserModel)(req, res);
      expect(mockUser.password).to.equal('newPass');
      expect(mockUser.resetCode).to.be.null;
      expect(mockUser.resetCodeExpires).to.be.null;
      expect(res.json.firstCall.args[0].message).to.equal('Password Reset Successfully');
    });
  });

  // ------------------- GET CURRENT USER -------------------
  describe('getCurrentUser Controller', function () {
    let req, res;

    beforeEach(() => {
      res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    });

    it('should return current user', async function () {
      req = { user: { _id: '123', username: 'john' } };
      await getCurrentUser()(req, res);
      const response = res.json.firstCall.args[0];
      expect(response.data.username).to.equal('john');
      expect(response.message).to.equal('Currently Logged In User');
    });

    it('should throw error if not logged in', async function () {
      req = { user: null };
      try { await getCurrentUser()(req, res); } catch (err) {
        expect(err.message).to.equal('Login First');
      }
    });
  });

});
