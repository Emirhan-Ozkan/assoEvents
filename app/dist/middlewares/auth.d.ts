import { Request, Response, NextFunction } from 'express';
export declare function loadUser(req: Request, res: Response, next: NextFunction): Promise<void>;
export declare function isLoggedIn(req: Request, res: Response, next: NextFunction): void;
export declare function hasRole(...roles: string[]): (req: Request, res: Response, next: NextFunction) => void;
export declare function canManageAsso(req: Request, res: Response, next: NextFunction): void;
export declare function canCreateEvent(req: Request, res: Response, next: NextFunction): void;
export declare function canManageEvent(req: Request, res: Response, next: NextFunction): Promise<void>;
//# sourceMappingURL=auth.d.ts.map