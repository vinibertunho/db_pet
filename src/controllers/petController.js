import * as petsModels from "../models/petsmodels.js";


export const getAllPets = async (req, res) => {
  try {
    const pets = await petsModels.AllPets();
    if (!pets || pets.length === 0) {
      return res.status(404).json({ message: "Nenhum pet encontrado" });
    }
    res.status(200).json(pets);
  } catch (error) {
    console.error("Erro ao buscar todos os pets:", error);
    res.status(500).json({ error: "Erro interno no servidor" });
  }
};


export const getPetById = async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ error: "ID inválido" });
    }

    const pet = await petsModels.PetById(id);
    if (!pet) {
      return res.status(404).json({ message: "Pet não encontrado" });
    }

    res.status(200).json(pet);
  } catch (error) {
    console.error(`Erro ao buscar pet com ID ${req.params.id}:`, error);
    res.status(500).json({ error: "Erro interno no servidor" });
  }
};


export const createPet = async (req, res) => {
  try {
    const { nome, especie, idade, dono } = req.body;

    if (!nome || !especie || idade === undefined || !dono) {
      return res
        .status(400)
        .json({ error: "Campos obrigatórios: nome, especie, idade, dono" });
    }

    const newPet = await petsModels.CreatePet({ nome, especie, idade, dono });
    res.status(201).json(newPet);
  } catch (error) {
    console.error("Erro ao criar pet:", error);
    res.status(500).json({ error: "Erro interno no servidor" });
  }
};


export const updatePet = async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ error: "ID inválido" });
    }

    const updateData = req.body;
    if (!updateData || Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: "Nenhum campo para atualizar" });
    }

    const existing = await petsModels.PetById(id);
    if (!existing) {
      return res.status(404).json({ message: "Pet não encontrado" });
    }

    const updatedPet = await petsModels.UpdatePet(id, updateData);
    res.status(200).json(updatedPet);
  } catch (error) {
    console.error(`Erro ao atualizar pet com ID ${req.params.id}:`, error);
    res.status(500).json({ error: "Erro interno no servidor" });
  }
};

export const deletePet = async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({ error: "ID inválido" });
    }

    const existing = await petsModels.PetById(id);
    if (!existing) {
      return res.status(404).json({ message: "Pet não encontrado" });
    }

    await petsModels.DeletePet(id);
    res.status(200).json({ message: "Pet removido com sucesso" });
  } catch (error) {
    console.error(`Erro ao deletar pet com ID ${req.params.id}:`, error);
    res.status(500).json({ error: "Erro interno no servidor" });
  }
};
