import { Router } from 'express';

const userRouter = Router();

// GET /users -> get all users

// 1. GET all users
userRouter.get('/', (req, res) => res.send({ title: 'GET all users' }));

// 2. GET user details (Fixed the double dot .. and changed path to /:id)
userRouter.get('/:id', (req, res) => res.send({ title: 'GET user details' }));

// 3. POST create user
userRouter.post('/', (req, res) => res.send({ title: 'CREATE new user' }));

// 4. DELETE user
userRouter.put('/:id', (req, res) => res.send({ title: 'UPDATE user' }));

userRouter.delete('/:id', (req, res) => res.send({ title: 'DELETE user' }));

export default userRouter;