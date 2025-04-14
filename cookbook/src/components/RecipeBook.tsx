import { useState, useEffect } from 'react';
import { Button, Checkbox, FormControlLabel } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import NewRecipeBox from './NewRecipeBox.tsx';
import CookbookPage from "./CookbookPage.tsx";
import { getAllRecipes } from '../../firebase/firebase-cookbook.ts';
import { Recipe } from '../types/recipe';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase/config/firebase';

const RecipeBook = () => {
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'recipes'), (snapshot) => {
      const recipesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Recipe));
      setRecipes(recipesData);
      setIsLoading(false);
      setHasLoaded(true);
    });
  
    return () => unsubscribe();
  }, []);

  const handleDialogClose = () => {
    setIsAddDialogOpen(false);
    refreshRecipes();
  };

  const refreshRecipes = async () => {
    const allRecipes = await getAllRecipes();
    setRecipes(allRecipes);
  };

  const filteredRecipes = showFavoritesOnly
    ? recipes.filter(recipe => recipe.isFavorite)
    : recipes;

  const handleRecipeUpdate = (updatedRecipe: Recipe) => {
    setRecipes(prevRecipes => 
      prevRecipes.map(recipe => 
        recipe.id === updatedRecipe.id ? updatedRecipe : recipe
      )
    );
  };

  return (
    <div className="flex flex-col justify-center m-[4rem] max-h-[calc(100dvh-6rem)]">
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-medium">Cookbook</h1>
        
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
      </div>
      

      <NewRecipeBox
        open={isAddDialogOpen}
        onClose={handleDialogClose}
      />

      {isLoading ? (
        <div className="mt-8 flex flex-col items-center">
          <p className="mt-4">Loading recipes...</p>
        </div>
      ) : hasLoaded && filteredRecipes.length === 0 ? (
        <div className="mt-8 text-lg text-center">
          {showFavoritesOnly
            ? "You haven't marked any recipes as favorites yet!"
            : "Your cookbook is empty. Add your first recipe to get started!"}
          <div className="mt-4">
            <Button 
              variant="outlined" 
              startIcon={<AddIcon />}
              onClick={() => setIsAddDialogOpen(true)}
            >
              Add Recipe
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center">
        <CookbookPage recipes={filteredRecipes} onRecipeUpdate={handleRecipeUpdate}/>
        </div>
      )}
    </div>
  );
}
export default RecipeBook;