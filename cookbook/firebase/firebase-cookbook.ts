import { collection, getDocs, query, where, addDoc, updateDoc, deleteDoc } from "firebase/firestore";

import { db } from "./config/firebase";
import { Recipe } from "../src/types/recipe.ts";

async function getAllRecipes() {
  const recipesCol = collection(db, 'recipes');
  const recipeSnapshot = await getDocs(recipesCol);
  const recipeList = recipeSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
  } as Recipe));
  return recipeList;
}

async function getRecipeByName(name: string) {
  const recipesCol = collection(db, "recipes");
  const q = query(recipesCol, where("name", "==", name));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
      console.warn(`No recipe found with name: ${name}`);
      return null;
  }

  return {
      id: snapshot.docs[0].id,
      ...snapshot.docs[0].data()
  } as Recipe;
}

async function addNewRecipe(recipe: Omit<Recipe, 'id'>) {
  const recipesCol = collection(db, "recipes");
  const docRef = await addDoc(recipesCol, recipe);
  return {
      id: docRef.id,
      ...recipe
  } as Recipe;
}

async function updateRecipeByName(name: string, updates: Partial<Recipe>) {
  const recipesCol = collection(db, "recipes");
  const q = query(recipesCol, where("name", "==", name));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
      console.warn(`No recipe found with name: ${name}`);
      return;
  }

  await updateDoc(snapshot.docs[0].ref, updates);
}

async function deleteRecipeByName(name: string) {
  const recipesCol = collection(db, "recipes");
  const q = query(recipesCol, where("name", "==", name));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
      console.warn(`No recipe found with name: ${name}`);
      return;
  }

  await deleteDoc(snapshot.docs[0].ref);
}

async function getRecipesByCuisine(cuisine: string) {
  const recipesCol = collection(db, "recipes");
  const q = query(recipesCol, where("cuisine", "==", cuisine));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
  } as Recipe));
}

export {
  getAllRecipes,
  getRecipeByName,
  addNewRecipe,
  updateRecipeByName,
  deleteRecipeByName,
  getRecipesByCuisine
};