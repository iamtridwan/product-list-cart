type Image = {
  thumbnail: string;
  mobile: string;
  tablet: string;
  desktop: string;
};

export interface Cake {
  image: Image;
  name: string;
  category: string;
  price: number;
  id: number;
  isSelected: boolean;
  quantity: number;
  total: number
}

export type Cart = {
  name: string;
  quantity: number;
  price: number;
  id:number;
};
