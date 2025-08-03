import { CarrinhoContext } from "@/context/CarrinhoContext";
import React from "react";

export const useCarrinhoContext = () => {
  const { carrinho, setCarrinho } = React.useContext(CarrinhoContext);

  function adicionarProduto(novoProduto) {
    const produtoExistente = carrinho.find(
      (produto) => produto.id === novoProduto.id
    );

    if (produtoExistente) {
      setCarrinho(
        carrinho.map((produto) =>
          produto.id === novoProduto.id
            ? { ...produto, quantidade: produto.quantidade + 1 }
            : produto
        )
      );
    } else {
      setCarrinho([...carrinho, { ...novoProduto, quantidade: 1 }]);
    }
  }
  function removerProduto(id) {
    const produto = carrinho.find((itemDoCarrinho) => itemDoCarrinho.id === id);
    // verifica se a quantidade é igual a um. Isso significa que este é o último

    const ultimoProd = produto.quantidade === 1;

    if (ultimoProd) {
      return setCarrinho(
        carrinho.filter((itemDoCarrinho) => itemDoCarrinho.id !== id)
      );
    }

    // Se não é o último produto do carrinho, só atualizamos a quantidade, removendo um item
    setCarrinho((carrinhoAnterior) =>
      carrinhoAnterior.map((itemDoCarrinho) => {
        if (itemDoCarrinho.id === id) itemDoCarrinho.quantidade -= 1;
        return itemDoCarrinho;
      })
    );
  }

  return {
    carrinho,
    setCarrinho,
    adicionarProduto,
    removerProduto,
  };
};
