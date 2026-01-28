// src/Test/UserTestCase.js
import chai from "chai";
import sinon from "sinon";
import fs from "fs";

const { expect } = chai;

import * as CloudinaryUtil from "../Utils/Cloudinary.js";
import * as EmailUtil from "../Utils/Email.js";
import User from "../Model/User.Model.js";
import {
  Signup,
  Login,
  Logout,
  ForgotPassword,
  VerifyResetCode,
  ResetPassword,
  ChangePassword,
  getCurrentUser
} from "../Controller/User.Controller.js";

describe("USER CONTROLLER UNIT TESTS", function () {
  this.timeout(10000); // Increase timeout for async operations

  let req, res;

  beforeEach(() => {
    req = {
      body: {},
      files: { profilepic: [{ path: "fake/path.jpg" }] },
      user: { _id: "64b3f1a0f1d2c1a123456789" } // valid ObjectId-like string
    };

    res = {
      statusCode: null,
      jsonData: null,
      status: function (code) { this.statusCode = code; return this; },
      json: function (data) { this.jsonData = data; return this; },
      cookie: function () { return this; },
      clearCookie: function () { return this; }
    };
  });

  afterEach(() => {
    sinon.restore(); // Restore all stubs after each test
  });

  // ================== SIGNUP TESTS ==================
  it("Signup → should create user successfully", async () => {
    req.body = { username: "mashood", fullname: "Mashood", email: "test@test.com", password: "123" };

    // Stub Mongoose methods
    sinon.stub(User, "findOne").resolves(null);
    sinon.stub(User, "create").resolves({ _id: req.user._id, ...req.body, profilepic: "fake-url" });
    sinon.stub(User, "findById").resolves({
      select: () => ({ username: req.body.username })
    });

    // Stub Cloudinary
    sinon.stub(CloudinaryUtil, "uploadonCloudinary").resolves("fake-url");

    // Stub fs.unlinkSync to avoid file system error
    sinon.stub(fs, "unlinkSync").returns(undefined);

    await Signup(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data.username).to.equal("mashood");
  });

  it("Signup → should throw error if user exists", async () => {
    req.body = { username: "mashood", fullname: "Mashood", email: "test@test.com", password: "123" };

    sinon.stub(User, "findOne").resolves({ _id: "1" });

    try {
      await Signup(req, res);
    } catch (err) {
      expect(err.message).to.equal("User With Same Information Already Exist");
    }
  });

  // ================== LOGIN TESTS ==================
  it("Login → should login user successfully", async () => {
    req.body = { email: "test@test.com", password: "123" };

    const fakeUser = {
      _id: req.user._id,
      isPasswordCorrect: async () => true,
      GenerateAccessToken: () => "access",
      GenerateRefreshToken: () => "refresh",
      save: async () => {}
    };

    sinon.stub(User, "findOne").resolves(fakeUser);
    sinon.stub(User, "findById").resolves({
      select: () => ({ username: "mashood" })
    });

    await Login(req, res);

    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data.username).to.equal("mashood");
  });

  // ================== LOGOUT TEST ==================
  it("Logout → should logout user", async () => {
    sinon.stub(User, "findByIdAndUpdate").resolves({});
    await Logout(req, res);
    expect(res.statusCode).to.equal(200);
  });

  // ================== FORGOT PASSWORD ==================
  it("ForgotPassword → should send reset email", async () => {
    req.body = { email: "test@test.com" };

    const fakeUser = {
      email: req.body.email,
      save: async () => {}
    };

    sinon.stub(User, "findOne").resolves(fakeUser);
    sinon.stub(EmailUtil, "SendResetPasswordEmail").resolves(true);

    await ForgotPassword(req, res);

    expect(res.statusCode).to.equal(200);
  });

  // ================== VERIFY RESET CODE ==================
  it("VerifyResetCode → should verify code successfully", async () => {
    req.body = { email: "test@test.com", code: "123456" };

    sinon.stub(User, "findOne").resolves({
      email: req.body.email,
      resetCode: 123456,
      resetCodeExpires: Date.now() + 10000
    });

    await VerifyResetCode(req, res);
    expect(res.statusCode).to.equal(200);
  });

  // ================== RESET PASSWORD ==================
  it("ResetPassword → should reset password successfully", async () => {
    req.body = { email: "test@test.com", code: "123456", newPassword: "newpass" };

    sinon.stub(User, "findOne").resolves({
      email: req.body.email,
      resetCode: 123456,
      resetCodeExpires: Date.now() + 10000,
      save: async () => {}
    });

    await ResetPassword(req, res);
    expect(res.statusCode).to.equal(200);
  });

  // ================== CHANGE PASSWORD ==================
  it("ChangePassword → should change password successfully", async () => {
    req.body = { oldPassword: "123", newPassword: "newpass" };

    sinon.stub(User, "findById").resolves({
      _id: req.user._id,
      isPasswordCorrect: async () => true,
      save: async () => {}
    });

    await ChangePassword(req, res);
    expect(res.statusCode).to.equal(200);
  });

  // ================== GET CURRENT USER ==================
  it("getCurrentUser → should return current user", async () => {
    await getCurrentUser(req, res);
    expect(res.statusCode).to.equal(200);
    expect(res.jsonData.data._id).to.equal(req.user._id);
  });
});
