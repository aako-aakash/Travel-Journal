export default function Entry(props){
   
    return(
        <article className="location">
            <div className="location-img-container">
                <img 
                    className="location-img" 
                    src={props.entry.img.src} 
                    alt={props.entry.img.alt} 
                />
            </div>
            <div className="info-container">
                <i className="fa-duotone fa-solid fa-location-dot"></i>
                <span className="location-name">{props.entry.LocationName}</span>
                <a href={props.entry.LocationLink} target="_blank">View on Google Maps</a>
                <h2 className="entry-title">{props.entry.LocationTitle}</h2>
                <p className="trip-dates">{props.entry.TripDates}</p>
                <p className="entry-text">{props.entry.LocationText}</p>

            </div>
        </article>
    )
}