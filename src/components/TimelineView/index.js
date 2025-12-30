import {Component} from 'react'

import {Chrono} from 'react-chrono'

import './index.css'

import CourseTimelineCard from '../CourseTimelineCard'

import ProjectTimelineCard from '../ProjectTimelineCard'

class TimelineView extends Component {
  renderProjectComponent = eachItem => (
    <ProjectTimelineCard key={eachItem.id} neweachItem={eachItem} />
  )

  renderCourseComponent = eachItem => (
    <CourseTimelineCard key={eachItem.id} eachItem={eachItem} />
  )

  render() {
    const {timelineItemsList} = this.props

    return (
      <div className="maincardTML">
        <h1 className="headingTV">MY JOURNEY OF CCBP 4.0</h1>

        <div className="chrnoSize">
          <Chrono
            className="chronoItem"
            mode="VERTICAL"
            items={timelineItemsList}
          >
            {timelineItemsList.map(eachItem =>
              eachItem.categoryId === 'PROJECT'
                ? this.renderProjectComponent(eachItem)
                : this.renderCourseComponent(eachItem),
            )}
          </Chrono>
        </div>
      </div>
    )
  }
}
export default TimelineView
