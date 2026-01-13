import MiniFunction from "./MiniFunction";

const miniFunctionIcons = [
    {
        id: 1, 
        image: '🧑',
    },
    {
        id: 2,
        image: '🎁',
    },
    {
        id: 3,
        image: '💵',
    },
    {
        id: 4,
        image: '⭐',
    }
];



const iconList = miniFunctionIcons.map(icons => <MiniFunction icons={icons} key={icons.id}/>)

const MiniFunctionBar = () => {

    return (
        <div className="flex justify-end" >
            {iconList}
        </div>
    )
}

export default MiniFunctionBar;