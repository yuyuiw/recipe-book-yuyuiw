import { Ingredient } from "./ingredient";

export interface Recipe{
    id: string; // unique identifier (generate hash for Firestore document ID)
    name: string;
    isFavorite: boolean; //false by default
    imageURL: string;
    skillLevel: string;
    timeNeeded: string;
    cuisine: string;
    ingredients: Ingredient[];
    description: string;
    steps: string;
}