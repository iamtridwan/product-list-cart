"use client";

import { ImageCard } from "./ui/components/ImageCard";
import { CartList } from "./ui/components/Cart";
import { useeAppContext } from "./context/AppContext";
import { useState } from "react";
import { ConfirmModal } from "./ui/components/ConfirmModal";
import { ScrollToBottom } from "./ui/components/ScrollToBottom";

export default function Home() {
  const { state, dispatch } = useeAppContext();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="relative flex items-start flex-col md:flex-row gap-12 px-6 md:px-8 lg:px-16 py-6 bg-[hsl(20,_50%,_98%)]">
      <div className="w-full md:w-[68%]">
        <h1 className="font-bold text-3xl md:text-5xl mb-12 text-[hsl(14,_65%,_9%)]">
          Deserts
        </h1>

        <div className="w-full  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {state.cakes.map((cake) => (
            <ImageCard
              cake={cake}
              key={cake.id}
              setCake={() => {
                dispatch({
                  type: "ADD_TO_CART",
                  payload: cake,
                });
              }}
            />
          ))}
        </div>
      </div>

      <CartList setComfirmOrder={() => setShowModal(true)} />
      {state.total > 0 && <ScrollToBottom />}
      {showModal && <ConfirmModal setShowModal={() => setShowModal(false)} />}
    </div>
  );
}
