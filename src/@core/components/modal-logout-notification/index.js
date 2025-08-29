// ** React Imports
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'

// ** Utils
import { useAuth } from '@src/utility/context/AuthContext'

export const ModalLogoutNotification = () => {
    const { isLoggedIn, user } = useAuth()

    return <Modal
        isOpen={!isLoggedIn && window.location.pathname !== '/login'}
        toggle={() => {}}
        className='modal-dialog-centered'
        modalClassName={'modal-dark'}
        key={'logout-notification'}
        >
        <ModalHeader>Session is Expired</ModalHeader>
        <ModalBody>
            Tart lemon drops macaroon oat cake chocolate toffee chocolate bar icing. Pudding jelly beans carrot cake
            pastry gummies cheesecake lollipop. I love cookie lollipop cake I love sweet gummi bears cupcake dessert.
        </ModalBody>
        <ModalFooter>
            <Button color='dark' onClick={() => { window.location.href = '/login' }}>
            Go to Login Page
            </Button>
        </ModalFooter>
    </Modal>
}

export default ModalLogoutNotification