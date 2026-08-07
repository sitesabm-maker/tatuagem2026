export type RevealVariant =
  | "left"
  | "right"
  | "scale"
  | "bottom"
  | "parallax"
  | "zoomOut";

export type GalleryItem = {
  id: string;
  /**
   * Caminho da foto real. Deixe null para usar a textura de placeholder.
   * Para publicar uma foto, salve o arquivo em /public/images/gallery/
   * e aponte o caminho aqui — nenhuma outra alteração é necessária.
   */
  src: string | null;
  alt: string;
  category: string;
  /** Controla a proporção do card no mosaico editorial. */
  size: "sm" | "md" | "lg" | "tall" | "wide";
  variant: RevealVariant;
};

// Estrutura pronta para receber as fotos reais do Allan.
// Basta preencher "src" com o caminho do arquivo em /public/images/gallery/.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g01",
    src: "/images/gallery/lion-chest.jpg",
    alt: "Tatuagem Black & Grey Realism — leão rugindo no peito",
    category: "Black & Grey Realism",
    size: "lg",
    variant: "left",
  },
  { id: "g02", src: null, alt: "Tatuagem realista — retrato", category: "Realismo", size: "md", variant: "right" },
  {
    id: "g03",
    src: "/images/gallery/lion-sleeve-warrior.jpg",
    alt: "Tatuagem Black & Grey Realism — leão e guerreiro, fechamento de braço",
    category: "Black & Grey Realism",
    size: "sm",
    variant: "scale",
  },
  {
    id: "g04",
    src: "/images/gallery/roses-hip.jpg",
    alt: "Tatuagem feminina — rosas em black & grey no quadril",
    category: "Feminina",
    size: "tall",
    variant: "bottom",
  },
  { id: "g05", src: null, alt: "Tatuagem pontilhismo", category: "Pontilhismo", size: "sm", variant: "parallax" },
  {
    id: "g06",
    src: "/images/gallery/lions-couple.jpg",
    alt: "Tatuagens Black & Grey Realism — leão e leoa, antebraços em casal",
    category: "Black & Grey Realism",
    size: "wide",
    variant: "zoomOut",
  },
  { id: "g07", src: null, alt: "Tatuagem feminina delicada", category: "Feminina", size: "sm", variant: "left" },
  {
    id: "g08",
    src: "/images/gallery/tiger-eyes.jpg",
    alt: "Tatuagem realista — olhos de tigre em close, antebraço",
    category: "Realismo",
    size: "lg",
    variant: "right",
  },
  { id: "g09", src: null, alt: "Tatuagem abstrata", category: "Abstrata", size: "md", variant: "scale" },
  { id: "g10", src: null, alt: "Tatuagem masculina — peito", category: "Masculina", size: "sm", variant: "bottom" },
  { id: "g11", src: null, alt: "Tatuagem realista — sombreado profundo", category: "Realismo", size: "tall", variant: "parallax" },
  { id: "g12", src: null, alt: "Tatuagem Black & Grey — perna", category: "Black & Grey Realism", size: "wide", variant: "zoomOut" },
];
