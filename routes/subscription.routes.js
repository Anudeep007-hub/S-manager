import { Router } from "express"; 
import authorize from "../middlewares/auth.middleware.js";
import { 
    createSubscription, 
    getUserSubscriptions, 
    getAllSubscriptions, 
    getSubscriptionById, 
    updateSubscription, 
    deleteSubscription, 
    cancelSubscription, 
    getUpcomingRenewals 
} from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();

subscriptionRouter.get('/', getAllSubscriptions);

subscriptionRouter.get('/:id', getSubscriptionById);

subscriptionRouter.post('/', authorize, createSubscription);

subscriptionRouter.put('/:id', authorize, updateSubscription);

subscriptionRouter.delete('/:id', authorize, deleteSubscription);

subscriptionRouter.get('/users/:id', authorize, getUserSubscriptions);

subscriptionRouter.put('/:id/cancel', authorize, cancelSubscription);

subscriptionRouter.get('/upcoming-renewals', getUpcomingRenewals);

export default subscriptionRouter;