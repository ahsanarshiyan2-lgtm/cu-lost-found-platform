import { Router } from "express";

import { adminRouter } from "./admin.routes";
import { authRouter } from "./auth.routes";
import { chatRouter } from "./chat.routes";
import { claimRouter } from "./claim.routes";
import { itemRouter } from "./item.routes";
import { notificationRouter } from "./notification.routes";
import { searchRouter } from "./search.routes";
import { supportRouter } from "./support.routes";
import { uploadsRouter } from "./uploads.routes";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/items", itemRouter);
apiRouter.use("/search", searchRouter);
apiRouter.use("/chat", chatRouter);
apiRouter.use("/claims", claimRouter);
apiRouter.use("/notifications", notificationRouter);
apiRouter.use("/admin", adminRouter);
apiRouter.use("/support", supportRouter);
apiRouter.use("/uploads", uploadsRouter);
