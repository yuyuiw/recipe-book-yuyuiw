import { useState, useEffect } from 'react';
import { Box, Typography, Chip, Button, IconButton,Paper } from '@mui/material';
import { 
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  NavigateBefore as PrevIcon,
  NavigateNext as NextIcon,
  Delete as DeleteIcon
} from '@mui/icons-material';
import { Recipe } from '../types/recipe.ts';
import { updateRecipeByName, deleteRecipeByName } from '../../firebase/firebase-cookbook.ts';

interface CookbookPageProps {
  recipes: Recipe[];
  onRecipeUpdate: (updatedRecipe: Recipe) => void;
}

const CookbookPage = ({recipes, onRecipeUpdate }: CookbookPageProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentRecipe = recipes[currentIndex];

  useEffect(() => {
    if (recipes.length > 0 && currentIndex >= recipes.length) {
      setCurrentIndex(Math.max(0, recipes.length - 1));
    }
  }, [recipes, currentIndex]);

  const handleFavoriteToggle = async () => {
    if (!currentRecipe) return;
    
    try {
      const updatedFavoriteStatus = !currentRecipe.isFavorite;
      
      await updateRecipeByName(currentRecipe.name, {
        isFavorite: updatedFavoriteStatus
      });

      onRecipeUpdate({
        ...currentRecipe,
        isFavorite: updatedFavoriteStatus
      });
      
    } catch (error) {
      console.error("Error updating favorite:", error);
    }
  };

  const handleDelete = async () => {
    await deleteRecipeByName(currentRecipe.name);
    const updatedRecipes = recipes.filter((_, i) => i !== currentIndex);
    setCurrentIndex(prev => Math.min(prev, updatedRecipes.length - 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(recipes.length - 1, prev + 1));
  };

  const getSkillLevelColor = () => {
    switch (currentRecipe.skillLevel) {
      case 'Beginner': return 'success';
      case 'Medium': return 'warning';
      case 'Advanced': return 'error';
      default: return 'default';
    }
  };

  if (!currentRecipe) {
    return (
      <Box className="flex items-center justify-center h-full">
        <Typography variant="h5">No recipe selected</Typography>
      </Box>
    );
  }

  return (
    <>
    <Paper elevation={3} className="flex max-h-[calc(100dvh-24rem)] w-3/4 rounded-2xl border border-solid border-gray-300 mt-[1rem]">
      <Box className="flex p-7 w-1/2 flex-col overflow-y-auto border-r border-r-gray-300">
        <Typography variant="h3" gutterBottom>
          {currentRecipe.name}
        </Typography>

        {currentRecipe.imageURL && (
          <Box className="mb-3 rounded-xl">
            <img src={currentRecipe.imageURL} alt={currentRecipe.name} className="w-full h-70 object-cover"/>
          </Box>
        )}

        <Typography variant="body1">
          {currentRecipe.description}
        </Typography>

        <Box className="flex gap-2 mb-5 mt-5 flex-wrap">
          <Chip label={`Cuisine: ${currentRecipe.cuisine}`} variant="outlined" />
          <Chip label={`Time: ${currentRecipe.timeNeeded}`} variant="outlined" />
          <Chip 
            label={`Skill: ${currentRecipe.skillLevel}`} 
            color={getSkillLevelColor()}
            variant="outlined"
          />
        </Box>

        <Typography variant="h6" gutterBottom>Ingredients</Typography>
        <ul className="pl-5 mb-5">
          {currentRecipe.ingredients.map((ingredient, i) => (
            <li key={i}>
              <Typography variant="body1">
                {ingredient.name} - {ingredient.quantity}
              </Typography>
            </li>
          ))}
        </ul>

        <Button
          color="error"
          startIcon={<DeleteIcon />}
          onClick={handleDelete}
        >
        </Button>
      </Box>

      <Box className="flex p-7 w-1/2 flex-col">
        <Box className="flex justify-between items-center mb-3">
          <Typography variant="h4">Steps</Typography>
          <IconButton onClick={handleFavoriteToggle} size="large">
            {currentRecipe.isFavorite ? (
              <BookmarkIcon color="primary" fontSize="large" />
            ) : (
              <BookmarkBorderIcon fontSize="large" />
            )}
          </IconButton>
        </Box>

        <Box className="flex-col overflow-y-auto h-full">
          {currentRecipe.steps.split('\n').map((step, i) => (
            <Typography key={i} sx={{ mb: 2 }}>
              {step}
            </Typography>
          ))}
        </Box>

        
      </Box>
    </Paper>
    
    <Box className="flex justify-center gap-5 mt-[2rem] h-[2rem]">
      <Button
        variant="contained"
        startIcon={<PrevIcon />}
        onClick={handlePrev}
        disabled={currentIndex === 0}
      >
      </Button>
      <Button
        variant="contained"
        endIcon={<NextIcon />}
        onClick={handleNext}
        disabled={currentIndex === recipes.length - 1}
      >
      </Button>
    </Box>
    </>
  );
};

export default CookbookPage;