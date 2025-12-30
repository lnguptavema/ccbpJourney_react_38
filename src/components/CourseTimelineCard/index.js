import './index.css'

import {AiFillClockCircle} from 'react-icons/ai'

const CourseTimelineCard = props => {
  const {eachItem} = props
  const {
    categoryId,
    tagsList,
    id,
    courseTitle,
    description,
    duration,
    title,
  } = eachItem
  return (
    <div className="mainCardCTC" key={id}>
      <div className="card1CTC">
        <h1 className="statHeadCTC">{courseTitle}</h1>
        <div className="miniCardPTC">
          <AiFillClockCircle />
          <p>{duration}</p>
        </div>
      </div>
      <p>{description}</p>
      <ul className="ulCardCTC">
        {tagsList.map(eachListItem => (
          <p className="listItemCTC" id={eachListItem.id}>
            {eachListItem.name}
          </p>
        ))}
      </ul>
    </div>
  )
}
export default CourseTimelineCard
