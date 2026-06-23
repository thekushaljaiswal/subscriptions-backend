import { Router } from 'express';

const subscriptionRouter = Router();


subscriptionRouter.get('/', (req, res) => res.send({ title: 'Get all Subscriptions' }));

subscriptionRouter.get('/:id', (req, res) => res.send({ title: 'Get all Subscriptions details' }));

subscriptionRouter.post('/', (req, res) => res.send({ title: 'CREATE Subscriptions' }));

subscriptionRouter.put('/:id', (req, res) => res.send({ title: 'UPDATE all Subscriptions' }));

subscriptionRouter.delete('/:id', (req, res) => res.send({ title: 'DELETE all Subscriptions' }));

subscriptionRouter.post('/user/:id', (req, res) => res.send({ title: 'GET all user Subscriptions' }));

subscriptionRouter.post('/:id/cancel', (req, res) => res.send({ title: 'CANCEL Subscriptions' }));

subscriptionRouter.post('/upcoming-r', (req, res) => res.send({ title: 'GET UPCOMING RENEWALS' }));

export default subscriptionRouter;