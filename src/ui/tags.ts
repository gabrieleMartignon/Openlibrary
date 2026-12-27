const inputTag = document.querySelector<HTMLInputElement>("#searchInput");
if (!inputTag) throw new Error("Input #searchInput non trovato");
const ulTag = document.querySelector("ul");
if (!ulTag) throw new Error("Input #searchInput non trovato");
const booksContainerWrapperTag = document.querySelector<HTMLDivElement>("#booksContainerWrapper")
if (!booksContainerWrapperTag) throw new Error("Div #booksContainerWrapper non trovato");
const booksContainerTag = document.querySelector<HTMLDivElement>("#booksContainer")
if (!booksContainerTag) throw new Error("Div #booksContainer non trovato");
const bookImgTag = booksContainerWrapperTag.querySelector<HTMLImageElement>('img');
if(!bookImgTag) throw new Error("Input #inputContainer non trovato");
const inputContainerTag = document.querySelector<HTMLDivElement>("#inputContainer");
if(!inputContainerTag) throw new Error("Input #inputContainer non trovato");
const paginationTag = document.querySelector<HTMLElement>("#pagination");
if (!paginationTag) throw new Error("Nav #pagination non trovato");
const prevButtonTag = document.querySelector<HTMLButtonElement>("#prevPage");
if (!prevButtonTag) throw new Error("Button #prevPage non trovato");
const nextButtonTag = document.querySelector<HTMLButtonElement>("#nextPage");
if (!nextButtonTag) throw new Error("Button #nextPage non trovato");
const pageLabelTag = document.querySelector<HTMLSpanElement>("#pageLabel");
if (!pageLabelTag) throw new Error("Span #pageLabel non trovato");
const bookModalTag = document.querySelector<HTMLDialogElement>("#bookModal");
if (!bookModalTag) throw new Error("Dialog #bookModal non trovato");
const bookModalContentTag = document.querySelector<HTMLDivElement>("#bookModalContent");
if (!bookModalContentTag) throw new Error("Div #bookModalContent non trovato");
const bookModalActionsTag = document.querySelector<HTMLDivElement>("#bookModalActions");
if (!bookModalActionsTag) throw new Error("Div #bookModalActions non trovato");
const closeModalButtonTag = document.querySelector<HTMLButtonElement>("#closeModal");
if (!closeModalButtonTag) throw new Error("Button #closeModal non trovato");
const favoritesButtonTag = document.querySelector<HTMLButtonElement>("#favoritesButton");
if (!favoritesButtonTag) throw new Error("Button #favoritesButton non trovato");
const randomButtonTag = document.querySelector<HTMLButtonElement>("#randomButton");
if (!randomButtonTag) throw new Error("Button #randomButton non trovato");

const input = inputTag;
const ul = ulTag;
const booksContainerWrapper = booksContainerWrapperTag
const booksContainer = booksContainerTag;
const inputContainer = inputContainerTag
const pagination = paginationTag;
const prevButton = prevButtonTag;
const nextButton = nextButtonTag;
const pageLabel = pageLabelTag;
const bookModal = bookModalTag;
const bookModalContent = bookModalContentTag;
const bookModalActions = bookModalActionsTag;
const closeModalButton = closeModalButtonTag;
const favoritesButton = favoritesButtonTag;
const randomButton = randomButtonTag;

export { input, ul, booksContainerWrapper, booksContainer, inputContainer, bookImgTag, pagination, prevButton, nextButton, pageLabel, bookModal, bookModalContent, bookModalActions, closeModalButton, favoritesButton, randomButton };
