import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Item.scss';
import { useTaskStore } from '../../Store/taskStore';
import { useGoalStore } from '../../Store/goalStore';
import { useMenuStore } from '../../Store/menuStore';
import type { task } from '../../Store/taskStore';
import type { goal } from '../../Store/goalStore';

const {removeTask} = useTaskStore.getState();
const {removeGoal} = useGoalStore.getState();

function Item(props:task | goal) {

const isActiveInMenu = useMenuStore((state) => state.menu.active);
const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (isActiveInMenu === 'tasks') {
    removeTask(props as task);
    } else {
    removeGoal(props as goal);
    }
}
    return (
    <Card >
        <Card.Body>
            <Card.Title>{props.name}</Card.Title>
            <Card.Text className="fw-bold">
                Descripcion
            </Card.Text>
            <Card.Text>
                {props.description}
            </Card.Text>
                    <Card.Text className="fw-bold">
                Fecha de Vencimiento
            </Card.Text>
                    <Card.Text className="fw-bold">
                {props.dueDate}
            </Card.Text>
        </Card.Body>
        <Card.Body>
        <Button onClick={handleRemove}>Eliminar</Button>
        </Card.Body>
    </Card>
    );
}

export default Item; 