// ** React Imports
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'

// ** Utils
import { useFacility } from '@src/utility/context/FacilityContext'
import { useAuth } from '@src/utility/context/AuthContext'

export const ModalFacility = () => {
    const { isHaveFacility } = useFacility()
    const { isLoggedIn, user } = useAuth()

    const excludedPath = ['/facility/new', '/register', '/login', '/forgot-password', '/reset-password', '/facility/success']
        
    return <Modal
        isOpen={!isHaveFacility && isLoggedIn && !excludedPath.includes(window.location.pathname)}
        toggle={() => {}}
        className='modal-dialog-centered'
        modalClassName={'modal-dark'}
        key={'logout-notification'}
        >        
        <ModalBody>
            Looks like you don’t have a facility registered.  
            Go ahead and add one by clicking "New Facility"!
        </ModalBody>
        <ModalFooter>
            <Button color='dark' onClick={() => { window.location.href = '/facility/new' }}>
                Create New Facility
            </Button>
        </ModalFooter>
    </Modal>
}

export default ModalFacility