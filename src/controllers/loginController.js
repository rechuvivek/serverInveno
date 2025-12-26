import loginUserService from "../models/loginModel.js"
import handleResponse from "../middleware/responseHandler.js";
export const login = async (req, res, next) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return handleResponse(res, 400, "Username and password are required");
    }

    try {
        const user = await loginUserService(username, password);

        if (user) {
            const safeUser = { user_id: user.user_id, username: user.username, role: user.role };
            handleResponse(res, 200, `User logged in successfully, welcome ${user.username}`, safeUser);
        } else {
            handleResponse(res, 401, "Wrong Username or Password, please check");
        }
    } catch (err) {
        next(err);
    }
};
