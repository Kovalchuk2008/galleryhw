import './Gallery.css';

import './Gallery.css';

const images = [
  { id: 1, url: "Pinkway.jpg", title: "Фото 1", author: "Ирина" },
  { id: 2, url: "Orange.jpeg", title: "Фото 2", author: "Артём" },
  { id: 3, url: "Summer.jpg", title: "Фото 3", author: "Кирилл" }
];

const GalleryItem = (props) => {
  return (
    <div className="gallery-item">
      <img src={props.item.url} alt={props.item.title} />
      <h3>{props.item.title}</h3>
      <p>Автор: {props.item.author}</p>
    </div>
  );
};

export const Gallery = () => {
  if (!images || images.length === 0) {
    return <p>Нет изображений для отображения</p>;
  }

  return (
    <div className="gallery">
      {images.map(elem => <GalleryItem key = {elem.id} item = {elem} />)}
    </div>
  );
};
export default Gallery;