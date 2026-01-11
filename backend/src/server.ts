import express from 'express';
import { PrismaClient } from '@prisma/client';
import { basicAuth } from './middleware/auth';
import cors from 'cors';

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.use(basicAuth);

app.get('/tasks', async (req, res) => {
  const tasks = await prisma.task.findMany({ where: { userId: (req as any).user.id } });
  res.json(tasks);
});

app.post('/tasks', async (req, res) => {
  const { title, deadline, groupName } = req.body;
  const task = await prisma.task.create({
    data: { title, deadline: deadline ? new Date(deadline) : null, groupName, userId: (req as any).user.id }
  });
  res.json(task);
});

app.patch('/tasks/:id', async (req, res) => {
  const { isDone } = req.body;
  const task = await prisma.task.update({
    where: { id: parseInt(req.params.id) },
    data: { isDone }
  });
  res.json(task);
});

app.listen(3001, () => console.log('Server running on port 3001'));