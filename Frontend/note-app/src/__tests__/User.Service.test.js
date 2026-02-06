import { jest } from "@jest/globals";

/* 1️⃣ Mock axios BEFORE importing service */
const mockPost = jest.fn();
const mockGet = jest.fn();
jest.unstable_mockModule("axios", () => ({
  default: {
    create: jest.fn(() => ({
      post: mockPost,
      get:mockGet
    })),
  },
}));

/* 2️⃣ Import after mocking */
const axios = (await import("axios")).default;
const { Signup,Login,getCurrentUser,Logout,ForgotPassword,ResetPassword,VerifyResetCode,ChangePassword} = await import("../Service/User.Service.js");

describe("Signup Service", () => {
  beforeEach(() => {
    mockPost.mockReset();
  });

  test("Signup should return response data on success", async () => {
    const mockFormData = new FormData();
    mockFormData.append("email", "test@test.com");
    mockFormData.append("password", "123456");

    mockPost.mockResolvedValue({
      data: {
        success: true,
        message: "User created successfully",
      },
    });

    const result = await Signup(mockFormData);

    expect(mockPost).toHaveBeenCalledWith(
      "users/signup",
      mockFormData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    expect(result).toEqual({
      success: true,
      message: "User created successfully",
    });
  });
});

describe("Login Service", () => {
  beforeEach(() => {
    mockPost.mockReset();
  });

  test("Login returns data on success", async () => {
    const loginData = {
      email: "test@test.com",
      password: "123456",
    };

    mockPost.mockResolvedValue({
      data: {
        token: "jwt-token",
        user: { id: 1, name: "Mashood" },
      },
    });

    const result = await Login(loginData);

    expect(mockPost).toHaveBeenCalledWith("/users/login", loginData);
    expect(result).toEqual({
      token: "jwt-token",
      user: { id: 1, name: "Mashood" },
    });
  });

  test("Login throws backend error message on failure", async () => {
    mockPost.mockRejectedValue({
      response: {
        data: {
          message: "Invalid credentials",
        },
      },
    });

    await expect(
      Login({ email: "wrong@test.com", password: "wrong" })
    ).rejects.toThrow("Invalid credentials");
  });
});
describe("getCurrentUser", () => {
  beforeEach(() => {
    mockGet.mockReset();
  });

  test("returns user data on success", async () => {
    mockGet.mockResolvedValue({
      data: { id: 1, name: "Mashood" },
    });

    const result = await getCurrentUser();

    expect(result).toEqual({ id: 1, name: "Mashood" });
  });

  test("throws error message on failure", async () => {
    mockGet.mockRejectedValue({
      response: { data: { message: "Unauthorized" } },
    });

    await expect(getCurrentUser()).rejects.toThrow("Unauthorized");
  });
});
test("Logout returns data on success", async () => {
  mockPost.mockResolvedValue({
    data: { success: true },
  });

  const result = await Logout();

  expect(mockPost).toHaveBeenCalledWith("users/logout", {});
  expect(result).toEqual({ success: true });
});

test("Logout throws error message on failure", async () => {
  mockPost.mockRejectedValue({
    response: { data: { message: "Not authenticated" } },
  });

  await expect(Logout()).rejects.toThrow("Not authenticated");
});

test("ForgotPassword returns data on success", async () => {
  const email = "test@test.com";
  mockPost.mockResolvedValue({
    data: { message: "Reset email sent" },
  });

  const result = await ForgotPassword(email);

  expect(mockPost).toHaveBeenCalledWith("users/forgotPassword", { email });
  expect(result).toEqual({ message: "Reset email sent" });
});

test("ForgotPassword throws error message on failure", async () => {
  const email = "wrong@test.com";
  mockPost.mockRejectedValue({
    response: { data: { message: "Email not found" } },
  });

  await expect(ForgotPassword(email)).rejects.toThrow("Email not found");
});

test("VerifyResetCode returns data on success", async () => {
  const email = "test@test.com";
  const code = "123456";

  mockPost.mockResolvedValue({
    data: { valid: true },
  });

  const result = await VerifyResetCode(email, code);

  expect(mockPost).toHaveBeenCalledWith("users/verifyResetCode", { email, code });
  expect(result).toEqual({ valid: true });
});

test("VerifyResetCode throws error message on failure", async () => {
  const email = "test@test.com";
  const code = "000000";

  mockPost.mockRejectedValue({
    response: { data: { message: "Invalid code" } },
  });

  await expect(VerifyResetCode(email, code)).rejects.toThrow("Invalid code");
});

test("ResetPassword returns data on success", async () => {
  const email = "test@test.com";
  const code = "123456";
  const newPassword = "newpass123";

  mockPost.mockResolvedValue({
    data: { success: true, message: "Password reset successfully" },
  });

  const result = await ResetPassword(email, code, newPassword);

  expect(mockPost).toHaveBeenCalledWith("users/resetPassword", { email, code, newPassword });
  expect(result).toEqual({ success: true, message: "Password reset successfully" });
});

test("ResetPassword throws error message on failure", async () => {
  const email = "test@test.com";
  const code = "000000";
  const newPassword = "newpass123";

  mockPost.mockRejectedValue({
    response: { data: { message: "Invalid reset code" } },
  });

  await expect(ResetPassword(email, code, newPassword)).rejects.toThrow("Invalid reset code");
});

test("ChangePassword returns data on success", async () => {
  const oldPassword = "oldpass123";
  const newPassword = "newpass123";

  mockPost.mockResolvedValue({
    data: { success: true, message: "Password changed successfully" },
  });

  const result = await ChangePassword(oldPassword, newPassword);

  expect(mockPost).toHaveBeenCalledWith("/users/change-password", { oldPassword, newPassword });
  expect(result).toEqual({ success: true, message: "Password changed successfully" });
});

test("ChangePassword throws error message on failure", async () => {
  const oldPassword = "wrongpass";
  const newPassword = "newpass123";

  mockPost.mockRejectedValue({
    response: { data: { message: "Incorrect old password" } },
  });

  await expect(ChangePassword(oldPassword, newPassword)).rejects.toThrow("Incorrect old password");
});
