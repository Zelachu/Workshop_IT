import './SearchPage.css'
import Input from './search_input/input'

export default function SearchPage(){
    return(
        <div className = "searchpage-wrapper">
            <div className = "searchbar-wrapper">
                <Input />
            </div>
            <div className = "video-container">
                <div className = "videos-wrapper">
                    <ul>
                        <li>Video</li>
                        <li>Video</li>
                        <li>Video</li>
                    </ul>
                </div>
                <div className = "most-liked-wrapper">
                    <ul>
                        <li>Top 1</li>
                        <li>Top 2</li>
                        <li>Top 3</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}