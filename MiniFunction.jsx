import IconButton from '../ui/IconButton';

const MiniFunction = (icons) => {

    return (
        // icon ref = prop.img
        // <div className="flex items-center gap-1">
        <div>
            {/* <p>MinFunction</p> */}
            <IconButton icon={icons.icons.image}/>
        </div>
    )
}


// const MiniFunction = (prop) => {

//     return (
//         <div className="flex justify-between mb-2" id="task-control">
//             <button className="px-6 py-2 font-semibold text-gray-100 bg-gray-800 border-none rounded cursor-pointer"
//                 data-cy="add-minifunction-button">Add Todo

//                 // icon ref = prop.img
//                 <div className="flex items-center gap-1">
//                     <IconButton icon={prop.icon}/>

//                 </div>
//             </button>

//         </div>
//     )
// }

export default MiniFunction;