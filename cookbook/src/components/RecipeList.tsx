import { useState, useEffect } from 'react';
import { Button, Checkbox, FormControlLabel } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import RecipeTable from './RecipeTable.tsx';
import NewRecipeBox from './NewRecipeBox.tsx';
import RecipeDetails from './RecipeDetails.tsx';
import { deleteRecipeByName, updateRecipeByName } from '../../firebase/firebase-cookbook.ts';
import { Recipe } from '../types/recipe.ts';
import { onSnapshot, collection } from 'firebase/firestore';
import { db } from '../../firebase/config/firebase';

const RecipeList = () => {
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'recipes'), (snapshot) => {
      const recipesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Recipe));
      setRecipes(recipesData);
    });
  
    return () => unsubscribe();
  }, []);

  const handleRecipeClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
  };

  // Filter recipes based on favorites toggle
  const filteredRecipes = showFavoritesOnly
    ? recipes.filter(recipe => recipe.isFavorite)
    : recipes;

  const handleDelete = async (id: string) => {
    try {
      // Find the recipe to get its name
      const recipeToDelete = recipes.find(r => r.id === id);
      if (!recipeToDelete) return;
      
      await deleteRecipeByName(recipeToDelete.name);
      setRecipes(recipes.filter(recipe => recipe.id !== id));
    } catch (error) {
      console.error("Error deleting recipe:", error);
    }
  };
  
  const handleToggleFavorite = async (id: string) => {
    try {
      const recipeToUpdate = recipes.find(r => r.id === id);
      if (!recipeToUpdate) return;
      
      const newFavoriteStatus = !recipeToUpdate.isFavorite;
      await updateRecipeByName(recipeToUpdate.name, { isFavorite: newFavoriteStatus });
      
      setRecipes(recipes.map(recipe => 
        recipe.id === id ? { ...recipe, isFavorite: newFavoriteStatus } : recipe
      ));
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center m-20 max-h-[calc(100dvh-6rem)]">
      <h1 className="text-3xl font-medium">Chef's Recipes</h1>
      
      <div className="flex justify-between w-full">
        <FormControlLabel
          control={
            <Checkbox 
              checked={showFavoritesOnly}
              onChange={(e) => setShowFavoritesOnly(e.target.checked)}
            />
          }
          label="Favorites Only"
        />
        <Button 
          variant="contained" 
          endIcon={<AddIcon />}
          onClick={() => setIsAddDialogOpen(true)}
        >
          New Recipe
        </Button>
      </div>

      <RecipeTable
        recipes={filteredRecipes}
        onRecipeClick={handleRecipeClick}
        onDelete={handleDelete}
        onToggleFavorite={handleToggleFavorite}
        showFavoritesOnly={showFavoritesOnly}
      />
      
      <RecipeDetails 
        recipe={selectedRecipe} 
        onClose={() => setSelectedRecipe(null)} 
      />

      <NewRecipeBox
        open={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
      />
    </div>
  );
};

export default RecipeList;