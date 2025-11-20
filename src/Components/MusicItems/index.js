import {AiOutlineDelete} from 'react-icons/ai'
import './index.css'

const MusicItems = props => {
  const {eachItem, onclickDelBtn} = props
  const {id, imageUrl, name, genre, duration} = eachItem

  const onDelIcon = () => {
    onclickDelBtn(id)
  }

  return (
    <li className="music-list-item">
      <div className="info-div">
        <img src={imageUrl} alt='track' className="music-track-img" />
        <div className="small-div">
          <p className="song-name">{name}</p>
          <p className="song-role">{genre}</p>
        </div>
      </div>
      <div className="duration-div">
        <p className="duration">{duration}</p>
        <button
          className="del-btn"
          type="button"
          data-testid="delete"
          onClick={onDelIcon}
        >
          <AiOutlineDelete size={25} />
        </button>
      </div>
    </li>
  )
}

export default MusicItems
