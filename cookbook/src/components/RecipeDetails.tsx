import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Chip,
  Typography,
  Divider,
  Box
} from '@mui/material';
import { Recipe } from '../types/recipe';
import CloseIcon from '@mui/icons-material/Close';

interface RecipeDetailsProps {
  recipe: Recipe | null;
  onClose: () => void;
}

const RecipeDetails: React.FC<RecipeDetailsProps> = ({ recipe, onClose }) => {
  if (!recipe) return null;

  const getSkillLevelColor = () => {
    switch (recipe.skillLevel) {
      case 'Beginner': return 'success';
      case 'Medium': return 'warning';
      case 'Advanced': return 'error';
      default: return 'default';
    }
  };

  return (
    <Dialog open={!!recipe} onClose={onClose}>
      <DialogTitle>
        <Box className="flex justify-between items-center">
          <Typography variant="h4">{recipe.name}</Typography>
          <Button onClick={onClose} startIcon={<CloseIcon />}></Button>
        </Box>
      </DialogTitle>
      <DialogContent dividers>
        {recipe.imageURL && (
          <Box className="flex justify-center mb-5">
            <img src={recipe.imageURL} alt={recipe.name} className="w-8/10 max-h-80 object-cover rounded-lg"/>
          </Box>
        )}

        <Typography variant="body1" paragraph>
          {recipe.description}
        </Typography>

        <Box className="flex gap-2 mb-3 flex-wrap">
          <Chip label={`Cuisine: ${recipe.cuisine}`} variant="outlined" />
          <Chip label={`Time: ${recipe.timeNeeded}`} variant="outlined" />
          <Chip 
            label={`Skill: ${recipe.skillLevel}`} 
            color={getSkillLevelColor()}
            variant="outlined"
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Ingredients */}
        <Typography variant="h6" gutterBottom>Ingredients</Typography>
        <ul style={{ paddingLeft: '20px' }}>
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>
              <Typography variant="body1">
                {ingredient.name} - {ingredient.quantity}
              </Typography>
            </li>
          ))}
        </ul>

        <Divider sx={{ my: 2 }} />

        {/* Steps */}
        <Typography variant="h6" gutterBottom>Steps</Typography>
        <ol className='pl-2'>
          {recipe.steps.split('\n').map((step, index) => (
            step.trim() && (
              <li key={index}>
                <Typography variant="body1">
                  {step}
                </Typography>
              </li>
            )
          ))}
        </ol>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default RecipeDetails;