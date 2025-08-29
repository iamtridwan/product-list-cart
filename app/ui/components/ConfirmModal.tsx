import { useAppContext } from "@/app/context/AppContext";
import Image from "next/image";

type Props = {
  setShowModal: () => void;
};
export const ConfirmModal = ({ setShowModal }: Props) => {
  const { state, dispatch } = useAppContext();

  return (
    <div className="bg-black/40 w-full h-screen fixed top-0 left-0 flex items-center justify-center">
      <div className="bg-white mb-4 rounded-md p-4 md:p-6 w-[90%] md:w-[50%] lg:w-[30%]">
        <Image
          src="/images/icon-order-confirmed.svg"
          alt="confirmed order icon"
          className="w-8 h-8 mb-4"
          width={20}
          height={20}
        />
        <h3 className="text-3xl mb-2 text-[hsl(14,_65%,_9%)] font-bold">Order Confirmed</h3>
        <p className="text-[12px] font-normal text-[hsl(12,_20%,_44%)]">We hope you enjoy your food!</p>
        <div className="rounded-md p-4 mt-4 mb-8 bg-[hsl(20,_50%,_98%)]">
          {state.cartList!.map((cart) => (
            <div
              className="w-full mb-3 pb-2 border-b-2 border-b-[hsl(7,_20%,_60%)]/20 flex items-center justify-between"
              key={cart.id}
            >
              <div className="flex items-center gap-2">
                <Image
                  src={cart.image.thumbnail}
                  width={50}
                  height={50}
                  className="rounded-md"
                  alt={`${cart.name} thumbnail`}
                />
                <div className="">
                  <h3 className="font-semibold text-[hsl(14,_65%,_9%)] text-[12px]">
                    {cart.name}
                  </h3>
                  <p className="flex items-center gap-6">
                    <span className="font-semibold text-[hsl(14,_86%,_42%)]">
                      {cart.quantity}x
                    </span>
                    <span className="font-medium text-[hsl(7,_20%,_60%)]">
                      @ ${cart.price.toFixed(2)}
                    </span>
                  </p>
                </div>
              </div>
              <span className="font-semibold text-[hsl(7,_20%,_60%)]">
                ${cart.total.toFixed(2)}
              </span>
            </div>
          ))}
          <div className="flex items-center w-full justify-between">
            <p className="font-normal text-[12px] text-[hsl(12,_20%,_44%)]">
              Order Total
            </p>
            <p className="font-bold text-xl text-[hsl(14,_65%,_9%)]">
              ${state.total.toFixed(2)}
            </p>
          </div>
        </div>
        <button 
          onClick={() => {
            setShowModal();
            dispatch({ type: "RESET_CART" });
          }}
          className="rounded-full px-12 py-3 w-full bg-[hsl(14,_86%,_42%)] hover:bg-[hsl(14,_65%,_9%)] text-[hsl(20,_50%,_98%)] hover:cursor-pointer"
        >
          Start New Order
        </button>
      </div>
    </div>
  );
};
