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
