import Image from "next/image";

export const ScrollToBottom = () => {
  const handleScroll = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
      left: 0,
    });
  };
  return (
    <button
      onClick={handleScroll}
      className="absolute right-3 top-[20%] md:hidden animate-bounce flex items-center justify-center rounded-full h-12 w-12 border-2 border-[hsl(14,_86%,_42%)]"
    >
      <Image src="/images/icon-add-to-cart.svg" alt="cart button" width={30} height={30} />
    </button>
  );
};
