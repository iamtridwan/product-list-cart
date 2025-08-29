import Image from "next/image";
import { SingleCart } from "./SingleCart";
import { useAppContext } from "@/app/context/AppContext";

type Props = {
  setComfirmOrder: () => void;
};
export const CartList = ({ setComfirmOrder }: Props) => {
  const { state } = useAppContext();
  return (
    <div className="w-full md:w-[28%] lg:w-[25%] bg-white rounded-md shadow-sm p-6 md:fixed md:top-10 md:right-6 lg:right-12">
      <h2 className="font-bold text-2xl text-[hsl(14,_86%,_42%)]">
        Your Cart ({state?.cartList!.length ?? 0})
      </h2>
      <div className="flex relative items-center flex-col justify-center mt-4 h-fit w-full">
        {state?.total === 0 ? (
          <Image
            src="/images/illustration-empty-cart.svg"
            alt="empty cart"
            width={200}
            height={200}
          />
        ) : (
          <>
            {state.cartList!.map((cart) => (
              <SingleCart cartItem={cart} key={cart.id} />
            ))}
            <div className="flex items-center w-full justify-between">
              <p className="font-normal text-[12px] text-[hsl(12,_20%,_44%)]">
                Order Total
              </p>
              <p className="font-bold text-xl lg:text-3xl text-[hsl(14,_65%,_9%)]">
                ${state.total.toFixed(2)}
              </p>
            </div>
            <div className="w-full flex items-center gap-2 lg:gap-3 my-6  bg-[hsl(20,_50%,_98%)] rounded-md px-2 lg:px-3 py-4">
              <Image
                src="/images/icon-carbon-neutral.svg"
                alt="carbon neutral icon"
                width={20}
                height={20}
              />
              <p className="font-normal text-[10px] lg:text-[12px] text-[hsl(12,_20%,_44%)]">
                This is a <span className="font-bold">carbon neutral</span>{" "}
                delivery
              </p>
            </div>

            <button
              onClick={setComfirmOrder}
              className="rounded-full px-6 lg:px-12 py-3 w-full bg-[hsl(14,_86%,_42%)] hover:bg-[hsl(14,_65%,_9%)] text-[hsl(20,_50%,_98%)] hover:cursor-pointer"
            >
              Confirm Order
            </button>
          </>
        )}
      </div>
    </div>
  );
};
