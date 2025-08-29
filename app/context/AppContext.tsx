"use client";

import { createContext, useContext, useReducer, ReactNode } from "react";
import { Cake } from "../lib/definitions";
import { cakeData } from "../lib/placeholder-data";

type StateType = {
  cartList: Cake[];
  cakes: Cake[];
  total: number
};

type ActionType =
  | { type: "ADD_TO_CART"; payload: Cake }
  | { type: "REMOVE_FROM_CART"; payload: number }
  | { type: "RESET_CART" }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } };

const initialState: StateType = { cartList: [], cakes: cakeData, total: 0 };

function reducer(state: StateType, action: ActionType): StateType {
  switch (action.type) {
    case "ADD_TO_CART":
      return {
        ...state,
        cartList: [...state.cartList!, action.payload],
        cakes: state.cakes.map((cake) => {
          if (cake.id === action.payload!.id) {
            return {
              ...cake,
              isSelected: true,
            };
          } else {
            return cake;
          }
        }),
        total: state.total + action.payload.total
      };
    case 'RESET_CART':
        return {
            ...state,
            cartList: [],
            cakes: cakeData,
            total: 0
        }
    case "REMOVE_FROM_CART":
      const filtered = state.cartList!.filter(
        (cart) => cart.id !== action.payload
      );
       
      return {
        ...state,
        cartList: filtered,
        cakes: state.cakes.map((cake) => {
          if (cake.id === action.payload) {
            return {
              ...cake,
              isSelected: false,
            };
          } else {
            return cake;
          }
        }),
        total: filtered.reduce((a, b) => b.total + a, 0)
      };
    case "UPDATE_QUANTITY":
        // update the cake in cart quantity
      const mapped = state.cartList!.map((cart) => {
        if (cart.id === action.payload.id) {
          return {
            ...cart,
            quantity: action.payload.quantity,
            total: action.payload.quantity * cart.price
          };
        } else {
          return cart;
        }
      });

      // update the cakes quantity
      const mappedCake = state.cakes.map(cake => {
        if(cake.id === action.payload.id) {
            return {
                ...cake,
                quantity: action.payload.quantity,
                total: action.payload.quantity * cake.price
            }
        } else {
            return cake
        }
      });
      

      return {
        ...state,
        cartList: mapped,
        cakes: mappedCake,
        total: mapped.reduce((a, b) => b.total + a, 0) // calculate the grand total
      };

    default:
      return state;
  }
}

const AppContext = createContext<{
  state: StateType;
  dispatch: React.Dispatch<ActionType>;
}>({
  state: initialState,
  dispatch: () => null,
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useeAppContext = () => useContext(AppContext);
