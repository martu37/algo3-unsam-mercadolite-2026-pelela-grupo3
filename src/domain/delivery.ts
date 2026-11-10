import type { OrderJSON } from './order'

export type DeliveryJSON = {
  name: string
  email: string
  phone: string
  city: string
  address: string
  type: string
}

export class Delivery {
  userName: string = ''
  userEmail: string = ''
  userPhone: string = ''
  userCity: string = ''
  userAddress: string = ''
  userDeliveryType: string = 'Envío a domicilio'

  static fromJSON(json: OrderJSON['delivery']): Delivery {
    return Object.assign(new Delivery(), {
      userName: json.name,
      userEmail: json.email,
      userPhone: json.phone,
      userCity: json.city,
      userAddress: json.address,
      userDileveyType: json.type,
    })
  }

  toJSON(): DeliveryJSON {
    return {
      name: this.userName,
      email: this.userEmail,
      phone: this.userPhone,
      city: this.userCity,
      address: this.userAddress,
      type: this.userDeliveryType,
    }
  }
}
