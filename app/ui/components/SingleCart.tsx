import { Cart } from "@/app/lib/definitions";
import { useAppContext } from "@/app/context/AppContext";
import Image from "next/image";

type Props = {
  cartItem: Cart;
  //   handleRemove: (val: number) => void;
};

export const SingleCart = ({ cartItem }: Props) => {
  const { dispatch } = useAppContext();

  return (
    <div className="w-full mb-3 flex items-center justify-between pb-3 border-b-1 border-b-[hsl(7,_20%,_60%)]/20">
      <div className="flex-1">
        <h4 className="font-semibold text-[hsl(12,_20%,_44%)] text-[12px] lg:text-[14px]">
          {cartItem.name}
        </h4>
        <p className="flex items-center gap-4 text-[14px]">
          <span className="font-semibold text-[hsl(14,_86%,_42%)]">
            {cartItem.quantity}x
          </span>
          <span className="font-medium text-[hsl(7,_20%,_60%)]">
            @ ${cartItem.price.toFixed(2)}
          </span>
          <span className="font-medium text-[hsl(7,_20%,_60%)]">
            ${(cartItem.price * cartItem.quantity).toFixed(2)}
          </span>
        </p>
      </div>

      <button
        onClick={() =>
          dispatch({ type: "REMOVE_FROM_CART", payload: cartItem.id })
        }
        className="rounded-full w-4 h-4 flex items-center justify-center hover:cursor-pointer border-2 border-[hsl(7,_20%,_60%)] p-0.5"
      >
        <Image src="/images/icon-remove-item.svg" alt="remove icon" width={18} height={18} />
      </button>
    </div>
  );
};
