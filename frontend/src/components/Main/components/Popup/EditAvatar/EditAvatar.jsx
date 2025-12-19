const EditAvatar = () => {
  return (
    <form className='popup__form' name='avatar-form' id='edit-avatar-form' noValidate>
      <label className='popup__field'>
        <input
          type='url'
          name='avatar'
          id='owner-avatar'
          className='popup__input popup__input_type_url'
          placeholder='Image link'
          required
        />
        <span className='popup__error' id='owner-avatar-error'></span>
      </label>
      <button type='submit' className='button popup__button'>
        Salvar
      </button>
    </form>
  );
};

export default EditAvatar;
