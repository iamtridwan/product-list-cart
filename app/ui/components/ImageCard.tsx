"use client";

import { Cake } from "@/app/lib/definitions";
import Image from "next/image";
import { useAppContext } from "@/app/context/AppContext";

type Props = {
  cake: Cake;
  setCake: () => void;
  //   setQuantity: (val:number) => void;
};

export const ImageCard = ({ cake, setCake }: Props) => {
  const { dispatch } = useAppContext();

  return (
    <div className={`relative rounded-md mb-8 w-full`}>
      <div
        className={`relative shadow-sm overflow-hidden rounded-md h-[260px] w-full ${
          cake.isSelected ? "border-3 border-[hsl(14,_86%,_42%)]" : ""
        }`}
      >
        <Image
          fill
          src={cake.image.desktop}
          alt={cake.name}
          className="hidden lg:block"
        />
        <Image
          fill
          src={cake.image.mobile}
          alt={cake.name}
          className="block md:hidden"
        />
        <Image
          fill
          src={cake.image.tablet}
          alt={cake.name}
          className="hidden md:block lg:hidden"
        />
      </div>
      {!cake.isSelected && (
        <button
          onClick={() => {
            setCake();
            // setSelected(!selected);
          }}
          className="absolute top-[64%] md:top-[64%] lg:top-[65%] hover:border-2 hover:border-[hsl(14,_86%,_42%)] hover:cursor-pointer hover:text-[hsl(14,_86%,_42%)] text-[hsl(12,_20%,_44%)] bg-[hsl(20,_50%,_98%)] rounded-full border-2 border-[hsl(7,_20%,_60%)] px-[10px] py-[8px] left-[20%] w-[60%] flex items-center justify-center gap-3"
        >
          <Image src="/images/icon-add-to-cart.svg" alt="cart icon" width={20} height={20} />
          <p>Add to Cart</p>
        </button>
      )}
      {cake.isSelected && (
        <div className="absolute top-[64%] md:top-[64%] lg:top-[65%] hover:border-2 hover:border-[hsl(14,_86%,_42%)] hover:cursor-pointer hover:text-[hsl(14,_86%,_42%)] text-[hsl(12,_20%,_44%)] bg-[hsl(14,_86%,_42%)] rounded-full px-[10px] p-[10px] left-[20%] w-[60%] flex items-center justify-between gap-3 ">
          <button
            disabled={cake.quantity === 1}
            onClick={() => {
              if (cake.quantity <= 1) {
                dispatch({
                  type: "UPDATE_QUANTITY",
                  payload: { id: cake.id, quantity: 1 },
                });
                // setQuantity(1)
              } else {
                dispatch({
                  type: "UPDATE_QUANTITY",
                  payload: { id: cake.id, quantity: cake.quantity - 1 },
                });
                // setQuantity(count - 1)
              }
            }}
            className="rounded-full w-5 h-5 border-2 flex items-center justify-center border-[hsl(13,_31%,_94%)] text-[hsl(13,_31%,_94%)] font-semibold hover:text-[hsl(14,_86%,_42%)] hover:bg-[hsl(13,_31%,_94%)]"
          >
            &minus;
          </button>
          <p className="text-[hsl(13,_31%,_94%)]">{cake.quantity}</p>
          <button
            onClick={() => {
              dispatch({
                type: "UPDATE_QUANTITY",
                payload: { id: cake.id, quantity: cake.quantity + 1 },
              });
              // setQuantity(count + 1)
            }}
            className="rounded-full w-5 h-5 border-2 flex items-center justify-center border-[hsl(13,_31%,_94%)] font-semibold text-[hsl(13,_31%,_94%)] hover:text-[hsl(14,_86%,_42%)] hover:bg-[hsl(13,_31%,_94%)]"
          >
            &#43;
          </button>
        </div>
      )}
      <div className="mt-10">
        <p className="font-normal text-[hsl(12,_20%,_44%)] text-[14px]">
          {cake.category}
        </p>
        <p className="font-bold text-[hsl(14,_65%,_9%)] text-[16px]">
          {cake.name}
        </p>
        <p className="font-semibold text-[hsl(14,_86%,_42%)] text-[14px]">
          ${cake.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
};
