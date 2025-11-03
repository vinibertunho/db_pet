import { Router } from "express";
import * as petsController from "../controllers/petController.js";

const router = Router();

router.get("/", petsController.getAllPets);
router.get("/:id", petsController.getPetById);
router.post("/", petsController.createPet);
router.delete("/:id", petsController.updatePet);
router.put("/:id", petsController.deletePet);
export default router;
