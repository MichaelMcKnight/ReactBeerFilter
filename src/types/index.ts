export interface Rating {
  average: number;
  reviews: number;
}

export interface Beer {
  id: number;
  image: string;
  name: string;
  price: string;
  rating: Rating;
}
