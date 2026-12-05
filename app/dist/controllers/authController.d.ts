import { Request, Response } from 'express';
export declare function signup(req: Request, res: Response): Promise<void>;
export declare function login(req: Request, res: Response): Promise<void>;
export declare function logout(req: Request, res: Response): void;
export declare function getForgotPage(req: Request, res: Response): void;
export declare function forgotPassword(req: Request, res: Response): Promise<void>;
export declare function getResetPage(req: Request, res: Response): Promise<void>;
export declare function resetPassword(req: Request, res: Response): Promise<void>;
//# sourceMappingURL=authController.d.ts.map