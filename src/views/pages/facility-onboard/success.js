import { Button, Form, Input, Row, Col } from 'reactstrap'
import comingSoonImg from '@src/assets/images/pages/coming-soon.svg'
import '@styles/base/pages/page-misc.scss'

const ComingSoon = () => {
  return (
    <div className='misc-wrapper'>      
      <div className='misc-inner p-2 p-sm-3'>
        <div className='w-100 text-center'>
          <h2 className='mb-3'>Successfully create new Facility 🚀</h2>          
          <Button className='btn-sm-block' color='primary' onClick={() => { window.location.href = '/' }}>
            Lets explore!
          </Button>
          <img className='img-fluid' src={comingSoonImg} alt='Coming soon page' />
        </div>
      </div>
    </div>
  )
}
export default ComingSoon
