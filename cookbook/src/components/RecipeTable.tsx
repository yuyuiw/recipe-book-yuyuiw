import RecipeRow from './RecipeRow';
import { Recipe } from '../types/recipe'; 
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

interface RecipeTableProps {
  recipes: Recipe[];
  onRecipeClick: (recipe: Recipe) => void;
  showFavoritesOnly: boolean;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

const RecipeTable: React.FC<RecipeTableProps> = ({recipes, onRecipeClick, showFavoritesOnly, onDelete, onToggleFavorite}) => {
  const filteredRecipes = showFavoritesOnly
    ? recipes.filter(recipe => recipe.isFavorite)
    : recipes;

  return (
    <div className="w-full">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell></TableCell>
            <TableCell>Dish</TableCell>
            <TableCell>Cuisine</TableCell>
            <TableCell>Time Required</TableCell>
            <TableCell>Skill Level</TableCell>
            <TableCell>Description</TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredRecipes.map(recipe => (
            <RecipeRow
              key={recipe.id}
              recipe={recipe}
              onDelete={onDelete}
              onToggleFavorite={onToggleFavorite}
              onRecipeClick={onRecipeClick}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default RecipeTable;