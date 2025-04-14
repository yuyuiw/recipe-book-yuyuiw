import { Recipe } from '../types/recipe';
import {
  TableCell,
  TableRow,
  IconButton,
} from "@mui/material";
import ClearIcon from '@mui/icons-material/Clear';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';

interface RecipeRowProps {
  recipe: Recipe;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onRecipeClick: (recipe: Recipe) => void;
}

const RecipeRow: React.FC<RecipeRowProps> = ({ recipe, onDelete, onToggleFavorite, onRecipeClick }) => {
  const handleIconClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent row click from firing
  };

  return (
    <TableRow 
    hover 
    onClick={() => onRecipeClick(recipe)}
    sx={{ cursor: 'pointer' }}
    >
      <TableCell>
        <IconButton onClick={(e) => { handleIconClick(e); onDelete(recipe.id)}}>
          <ClearIcon/>
        </IconButton>
      </TableCell>
      <TableCell>{recipe.name}</TableCell>
      <TableCell>{recipe.cuisine}</TableCell>
      <TableCell>{recipe.timeNeeded}</TableCell>
      <TableCell>{recipe.skillLevel}</TableCell>
      <TableCell>{recipe.description}</TableCell>
      <TableCell>
        <IconButton onClick={(e) => { handleIconClick(e); onToggleFavorite(recipe.id);
          }}>
          {recipe.isFavorite ? <BookmarkIcon color="primary"/> : <BookmarkBorderIcon/>}
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

export default RecipeRow;