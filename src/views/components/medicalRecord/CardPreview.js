import { Eye } from 'react-feather'
import { Button, Card, CardBody, CardText } from 'reactstrap'
import { Link } from 'react-router-dom'
import blankAvatar from '@src/assets/images/avatars/avatar-blank.png'

const CardPreview = props => {
    const { title, subtitle, buttonText, imageUrl, buttonIcon, onClick, isShowButton } = props

    let imgUrl = blankAvatar

    if (imageUrl) {
        imgUrl = imageUrl
    }


    let BtnIcon = Eye
    if (buttonIcon) {
        BtnIcon = buttonIcon
    }

    let isShowBtn = true
    if (isShowButton === true) {
        isShowBtn = true
    } else if (isShowButton === false) {
        isShowBtn = false
    } else {
        isShowBtn = false
    }

    return <Card className='ecommerce-card' key='doctor-info'>
        <div className='item-img text-center mx-auto'>        
        <img className='img-fluid' src={imgUrl} alt='Image name' />        
        </div>
        <CardBody>                
        <div className='item-name'>
            <Link to={`/apps/ecommerce/product`}>{title}</Link>
        </div>
        <CardText className='item-description'>{subtitle}</CardText>
        </CardBody>
        <div className='item-options text-center'>     
            
        { isShowBtn && (
            <Button
                style={{ width: '100%', borderRadius: '0px 0px 5px 5px' }}
                color='primary'
                tag='button'
                className='btn-cart move-cart'   
                onClick={onClick}                           
            >
                <BtnIcon className='mr-50' size={14} />
                <span>{buttonText}</span>
            </Button>
        )}           
        
        </div>
    </Card>
}

export default CardPreview