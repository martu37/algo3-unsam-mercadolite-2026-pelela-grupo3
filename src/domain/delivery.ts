export type DeliveryJSON = {
  customer: string
  destination: string
  address: string
  email: string
  phone: string
  deliveryType: string
}

export class Delivery {
  userName: string = ''
  userEmail: string = ''
  userPhone: string = ''
  userCity: string = ''
  userAddress: string = ''
  userDeliveryType: string = 'Envío a domicilio'

  static fromJSON(json: DeliveryJSON): Delivery {
    return Object.assign(new Delivery(), {
      userName: json.customer,
      userEmail: json.email,
      userPhone: json.phone,
      userAddress: json.address,
      userCity: json.destination,
      userDeliveryType: json.deliveryType,
    })
  }

  toJSON(): DeliveryJSON {
    return {
      customer: this.userName,
      destination: this.userCity,
      address: this.userAddress,
      email: this.userEmail,
      phone: this.userPhone,
      deliveryType: this.userDeliveryType,
    }
  }
}
