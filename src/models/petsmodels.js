import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// 🔹 Buscar todos os pets
export const AllPets = async () => {
  return await prisma.pet.findMany();
};

// 🔹 Buscar pet por ID
export const PetById = async (id) => {
  return await prisma.pet.findUnique({
    where: { id: Number(id) },
  });
};

// 🔹 Criar novo pet
export const CreatePet = async (data) => {
  const { nome, especie, idade, dono } = data;
  return await prisma.pet.create({
    data: {
      nome,
      especie,
      idade: Number(idade),
      dono,
    },
  });
};

// 🔹 Atualizar pet
export const UpdatePet = async (id, data) => {
  return await prisma.pet.update({
    where: { id: Number(id) },
    data,
  });
};

// 🔹 Deletar pet
export const DeletePet = async (id) => {
  return await prisma.pet.delete({
    where: { id: Number(id) },
  });
};
