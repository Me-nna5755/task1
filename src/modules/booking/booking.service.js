



import { Booking } from "../../database/model/booking.model.js"

export const createBookingService = async (userId, data) => {

    const { title, bookingDate } = data

    if (new Date(bookingDate) < new Date()) {
        return { message: "Booking date cannot be in the past" }
    }

    const booking = await Booking.create({
        userId,
        title,
        bookingDate,
        status: "pending"
    })

    return {
        message: "Booking created",
        booking
    }
}

export const getMyBookingsService = async (userId) => {

    const bookings = await Booking.find({ userId })

    return bookings
}

export const getBookingByIdService = async (bookingId, userId) => {

    const booking = await Booking.findById(bookingId)

    if (!booking) {
        return { message: "Booking not found" }
    }

    if (booking.userId.toString() !== userId) {
        return { message: "Not allowed" }
    }

    return booking
}

export const updateBookingService = async (bookingId, userId, data) => {

    const booking = await Booking.findById(bookingId)

    if (!booking) {
        return { message: "Booking not found" }
    }

    if (booking.userId.toString() !== userId) {
        return { message: "Not allowed" }
    }

    if (booking.status === "cancelled") {
        return { message: "Cannot update cancelled booking" }
    }

    if (data.bookingDate && new Date(data.bookingDate) < new Date()) {
        return { message: "Invalid booking date" }
    }

    const updated = await Booking.findByIdAndUpdate(
        bookingId,
        data,
        { new: true }
    )

    return {
        message: "Booking updated",
        updated
    }
}

export const cancelBookingService = async (bookingId, userId) => {

    const booking = await Booking.findById(bookingId)

    if (!booking) {
        return { message: "Booking not found" }
    }

    if (booking.userId.toString() !== userId) {
        return { message: "Not allowed" }
    }

    booking.status = "cancelled"
    await booking.save()

    return {
        message: "Booking cancelled",
        booking
    }
}