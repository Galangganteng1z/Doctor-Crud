
import { Fragment } from 'react'
import '@styles/react/libs/flatpickr/flatpickr.scss'
import '@styles/react/pages/page-account-settings.scss'
import Avatar from '@components/avatar'
import { Coffee } from 'react-feather'


export const ToastSuccess = ({ title, message}) => (
    <Fragment>
        <div className='toastify-header'>
        <div className='title-wrapper'>
            <Avatar size='sm' color='success' icon={<Coffee size={12} />} />
            <h6 className='toast-title font-weight-bold'>{title}</h6>
        </div>
        </div>
        <div className='toastify-body'>
        <span>{message}</span>
        </div>
    </Fragment>
)

export const ToastError =  ({ title, message}) => (
    <Fragment>
        <div className='toastify-header'>
        <div className='title-wrapper'>
            <Avatar size='sm' color='danger' icon={<Coffee size={12} />} />
            <h6 className='toast-title font-weight-bold'>{title}</h6>
        </div>
        </div>
        <div className='toastify-body'>
        <span>{message}</span>
        </div>
    </Fragment>
)