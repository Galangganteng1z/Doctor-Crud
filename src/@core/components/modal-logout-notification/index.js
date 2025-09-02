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
            Your session is expired, we will log you out. But don't worry, you can re-login, see you!
        </ModalBody>
        <ModalFooter>
            <Button color='dark' onClick={() => { window.location.href = '/login' }}>
            Go to Login Page
            </Button>
        </ModalFooter>
    </Modal>
}

export default ModalLogoutNotification