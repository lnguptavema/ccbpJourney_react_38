import {Component} from 'react'

import {AiFillCalendar} from 'react-icons/ai'

import './index.css'

class ProjectTimelineCard extends Component {
  render() {
    const {neweachItem} = this.props
    const {
      categoryId,
      id,
      projectTitle,
      imageUrl,
      projectUrl,
      description,
      duration,
      title,
    } = neweachItem
    console.log(neweachItem)
    return (
      <div className="mainCardPTC" key={id}>
        <img className="imgagePTC" src={imageUrl} alt="project" />
        <div className="card1PTC">
          <h1>{projectTitle} </h1>
          <div className="miniCardPTC">
            <AiFillCalendar />
            <p>{duration} </p>
          </div>
        </div>
        <p className="descPTC">{description} </p>
        <a href={projectUrl}>Visit</a>
      </div>
    )
  }
}
export default ProjectTimelineCard
