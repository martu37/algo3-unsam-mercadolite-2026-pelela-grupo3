export type DeliveryJSON = {
  customer: string
  destination: string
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
    const separator = json.destination.lastIndexOf(', ')
    return Object.assign(new Delivery(), {
      userName: json.customer,
      userEmail: json.email,
      userPhone: json.phone,
      userAddress: separator >= 0 ? json.destination.slice(0, separator) : json.destination,
      userCity: separator >= 0 ? json.destination.slice(separator + 2) : '',
      userDileveyType: json.deliveryType,
    })
  }

  toJSON(): DeliveryJSON {
    return {
      customer: this.userName,
      destination: `${this.userAddress}, ${this.userCity}`,
      email: this.userEmail,
      phone: this.userPhone,
      deliveryType: this.userDeliveryType,
    }
  }

  static fromSummary(customer: string, destination: string): Delivery {
    const separator = destination.lastIndexOf(', ')
    return Object.assign(new Delivery(), {
      userName: customer,
      userAddress: separator >= 0 ? destination.slice(0, separator) : destination,
      userCity: separator >= 0 ? destination.slice(separator + 2) : '',
    })
  }

  get destination(): string {
    return `${this.userAddress}, ${this.userCity}`
  }
}
