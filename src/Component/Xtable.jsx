import React, { useState } from "react";

const Xtable = ()=>{
    const [data, setData] = useState(
[

    { date: "2022-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-02", views: 150, article: "Article 2" },

    { date: "2023-09-02", views: 120, article: "Article 3" },

    { date: "2020-09-03", views: 200, article: "Article 4" }

]

)
const sortByDate = ()=>{
    const sortedDate = [...data].sort((a,b)=>{
        const aDate = new Date(a.date);
        const bDate = new Date(b.date);
        if(aDate - bDate!==0)
            return bDate - aDate;
        else
            return b.views - a.views;


    });
    setData(sortedDate);

};
const sortByView =()=>{
    const sortedView = [...data].sort((a,b)=>{
    if(b.views - a.views!==0)
        return b.views - a.views;
    else
        return b.date - a.date;
    
});
setData(sortedView);

}


    return (
        <div style={{padding:"10px"}}>
            <h1>Date and Views Table</h1>
            <button onClick={sortByDate}>Sort by Date</button>
            <button onClick={sortByView}>Sort by View</button>
            <table>
                <thead>
                     <tr>
                        <th>date:</th>
                        <th>views:</th>
                        <th>articles:</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row,index)=>(
                        <tr key={index}>
                            <td>{row.date}</td>
                            <td>{row.views}</td>
                            <td>{row.article}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}

export default Xtable;