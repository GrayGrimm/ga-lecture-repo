import { prototypejs } from "globals";

const FounderListItem = ({ name, title, credential }) => {
    return (
        <li>
            <h3>Hello, I'm {name}, the {title}!</h3>
            <p>My credentials: {credential}</p>
        </li>
    );
};

export default FounderListItem;

// OR
//  const FounderListItem = (props) => {
//      const { founder } = props
//      return (
//          <li>
//            <h3>Hello, I'm {founder.name} the {founder.title}!</h3>
//            <p>{founder.credential}</p>
//          </li>
//         );
//      };
//
//export default FounderListItem;


