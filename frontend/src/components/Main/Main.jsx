import { useContext, useEffect, useState } from "react";
import Popup from "./components/Popup/Popup";
import NewCard from "./components/Popup/NewCard/NewCard";
import EditProfile from "./components/Popup/EditProfile/EditProfile";
import EditAvatar from "./components/Popup/EditAvatar/EditAvatar";
import Card from "./components/Card/Card";
import api from "./../../utils/api";
import CurrentUserContext from "../../context/CurrentUserContext";

const Main = (props) => {
  const userContext = useContext(CurrentUserContext);
  const { currentUser } = userContext;

  const [cards, setCards] = useState([]);

  useEffect(() => {
    api
      .getInitialCards()
      .then((data) => setCards(data))
      .catch((error) => {
        console.log("erro ao tentar buscar os card", error);
      });
  }, []);

  const [popup, setPopup] = useState(null);

  const newCardPopup = {
    title: "Novo Local",
    children: <NewCard onAddPlaceSubmit={handleAddPlaceSubmit} />,
  };
  const editProfile = { title: "Editar perfil", children: <EditProfile /> };
  const editAvatar = { title: "Editar avatar", children: <EditAvatar /> };

  function handleOpenPopup(popup) {
    setPopup(popup);
  }

  function handleClosePopup() {
    setPopup(null);
  }

  function handleCardDelete(card) {
    api
      .deleteCard(card._id)
      .then(() => {
        setCards((cards) =>
          cards.filter((currentCard) => currentCard._id !== card._id)
        );
      })
      .catch((error) => console.log("erro ao tentar deletar o card", error));
  }

  function handleAddPlaceSubmit(data) {
    api
      .addNewCard(data)
      .then((newCard) => {
        setCards([newCard, ...cards]);
        handleClosePopup();
      })
      .catch((error) =>
        console.log("Erro ao tentar criar um novo local", error)
      );
  }

  return (
    <main className="content">
      <section className="profile page__section">
        <div className="profile__avatar">
          <img
            className="profile__avatar-img"
            src={currentUser.avatar}
            alt="Avatar"
          />
          <button
            aria-label="Edit avatar"
            className="profile__avatar-edit"
            type="button"
            onClick={() => handleOpenPopup(editAvatar)}
          />
        </div>
        <div className="profile__info">
          <h1 className="profile__title">{currentUser.name}</h1>
          <button
            aria-label="Edit profile"
            className="profile__edit-button"
            type="button"
            onClick={() => handleOpenPopup(editProfile)}
          />

          <p className="profile__description">{currentUser.about}</p>
        </div>
        <button
          aria-label="Add card"
          className="profile__add-button"
          type="button"
          onClick={() => handleOpenPopup(newCardPopup)}
        />
      </section>
      <section className="cards page__section">
        <ul className="cards__list">
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              handleOpenPopup={handleOpenPopup}
              onCardDelete={handleCardDelete}
            />
          ))}
        </ul>
      </section>

      {popup && (
        <Popup onClose={handleClosePopup} title={popup.title}>
          {popup.children}
        </Popup>
      )}
    </main>
  );
};

export default Main;
