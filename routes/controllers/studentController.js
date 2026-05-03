import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createStudent = async (req, res) => {
  const student = await prisma.student.create({ data: req.body });
  res.json(student);
};

export const getStudents = async (req, res) => {
  const students = await prisma.student.findMany();
  res.json(students);
};

export const deleteStudent = async (req, res) => {
  await prisma.student.delete({
    where: { id: Number(req.params.id) },
  });
  res.json({ message: "Deleted" });
};