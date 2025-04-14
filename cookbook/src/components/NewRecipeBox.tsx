import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box,
  IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import { Recipe } from '../types/recipe';
import { addNewRecipe } from '../../firebase/firebase-cookbook.ts';


interface NewRecipeBoxProps {
  open: boolean;
  onClose: () => void;
}

const NewRecipeBox: React.FC<NewRecipeBoxProps> = ({ open, onClose }) => {
  const [newRecipe, setNewRecipe] = useState<Omit<Recipe, 'id'>>({
    name: '',
    imageURL: '',
    skillLevel: 'Beginner',
    cuisine: 'Italian',
    timeNeeded: '',
    ingredients: [{ quantity: '', name: '' }],
    description: '',
    steps: '',
    isFavorite: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewRecipe({ ...newRecipe, [name]: value });
  };

  const handleIngredientChange = (index: number, field: 'quantity' | 'name', value: string) => {
    const updatedIngredients = [...newRecipe.ingredients];
    updatedIngredients[index][field] = value;
    setNewRecipe({ ...newRecipe, ingredients: updatedIngredients });
  };

  const addIngredientField = () => {
    setNewRecipe({
      ...newRecipe,
      ingredients: [...newRecipe.ingredients, { quantity: '', name: '' }]
    });
  };

  const removeIngredientField = (index: number) => {
    const updatedIngredients = newRecipe.ingredients.filter((_, i) => i !== index);
    setNewRecipe({ ...newRecipe, ingredients: updatedIngredients });
  };

  const handleSubmit = async () => {
    const addedRecipe = await addNewRecipe(newRecipe);
    console.log("Recipe added successfully:", addedRecipe);
    
    setNewRecipe({
      name: '',
      imageURL: '',
      skillLevel: 'Beginner',
      cuisine: 'Italian',
      timeNeeded: '',
      ingredients: [{ quantity: '', name: '' }],
      description: '',
      steps: '',
      isFavorite: false
    });
    
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose}>
      <form onSubmit={(e) => {
      e.preventDefault();
      handleSubmit();
      }}>
      <DialogTitle>
        <Box className="flex justify-between items-center">
          Add New Recipe
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Box className="flex flex-col gap-5 mt-2">
          <TextField
            label="Dish Name"
            name="name"
            value={newRecipe.name}
            onChange={handleInputChange}
            fullWidth
          />

          <TextField
            label="Image URL"
            name="imageURL"
            value={newRecipe.imageURL}
            onChange={handleInputChange}
            fullWidth
          />

          <FormControl component="fieldset" fullWidth>
            <FormLabel component="legend">Skill Level</FormLabel>
            <RadioGroup
              name="skillLevel"
              value={newRecipe.skillLevel}
              onChange={(e) => setNewRecipe({
                ...newRecipe,
                skillLevel: e.target.value as "Beginner" | "Medium" | "Advanced"
              })}
            >
              <FormControlLabel
                value="Beginner"
                control={<Radio />}
                label="Beginner"
              />
              <FormControlLabel
                value="Medium"
                control={<Radio />}
                label="Medium"
              />
              <FormControlLabel
                value="Advanced"
                control={<Radio />}
                label="Advanced"
              />
            </RadioGroup>
          </FormControl>

          <FormControl component="fieldset" fullWidth>
            <FormLabel component="legend">Cuisine</FormLabel>
            <RadioGroup
              name="cuisine"
              value={newRecipe.cuisine}
              onChange={(e) => setNewRecipe({
                ...newRecipe,
                cuisine: e.target.value as "Italian" | "Continental" | "Asian" | "American" | "Other"
              })}
            >
              <FormControlLabel
                value="Italian"
                control={<Radio />}
                label="Italian"
              />
              <FormControlLabel
                value="Continental"
                control={<Radio />}
                label="Continental"
              />
              <FormControlLabel
                value="Asian"
                control={<Radio />}
                label="Asian"
              />
              <FormControlLabel
                value="American"
                control={<Radio />}
                label="American"
              />
              <FormControlLabel
                value="Other"
                control={<Radio />}
                label="Other"
              />
            </RadioGroup>
          </FormControl>

          <TextField
            label="Time Required"
            name="timeNeeded"
            value={newRecipe.timeNeeded}
            onChange={handleInputChange}
            fullWidth
          />

          <Box>
            <p className="mb-2">Ingredients</p>
            {newRecipe.ingredients.map((ingredient, index) => (
              <Box key={index} className="flex gap-4 mb-4">
                <TextField
                  label="Quantity"
                  value={ingredient.quantity}
                  onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
                  fullWidth
                />
                <TextField
                  label="Name"
                  value={ingredient.name}
                  onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                  fullWidth
                />
                <Button onClick={() => removeIngredientField(index)}>Remove</Button>
              </Box>
            ))}
            <IconButton onClick={addIngredientField} color="primary" aria-label="add ingredient"><AddIcon /></IconButton>
          </Box>

          <TextField
            label="Description"
            name="description"
            value={newRecipe.description}
            onChange={handleInputChange}
            fullWidth
            multiline
            rows={3}
          />

          <TextField
            label="Steps"
            name="steps"
            value={newRecipe.steps}
            onChange={handleInputChange}
            fullWidth
            multiline
            rows={4}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button type="submit" variant="contained" color="primary">Submit</Button>
      </DialogActions>
      </form>
    </Dialog>
  );
};

export default NewRecipeBox;